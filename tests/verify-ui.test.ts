import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { digitarCodigo } from "../lib/verify-ui.ts";

const vazio = () => Array<string>(6).fill("");
const cod = (s: string) => s.split("");

test("código: um dígito por campo anda para o próximo e para no último", () => {
  assert.deepEqual(digitarCodigo(vazio(), 0, "2"), { digits: ["2", "", "", "", "", ""], foco: 1 });
  assert.deepEqual(digitarCodigo(cod("24681").concat(""), 5, "0"), { digits: cod("246810"), foco: 5 });
});

test("código: digitar por cima troca o dígito, dos dois lados do cursor", () => {
  const errado = cod("111111");
  assert.deepEqual(digitarCodigo(errado, 0, "12"), { digits: cod("211111"), foco: 1 });
  assert.deepEqual(digitarCodigo(errado, 0, "21"), { digits: cod("211111"), foco: 1 });
  assert.deepEqual(digitarCodigo(errado, 0, "2"), { digits: cod("211111"), foco: 1 });
  assert.deepEqual(digitarCodigo(errado, 0, "11"), { digits: errado, foco: 1 });
});

test("código: o preenchimento do iPhone, com o código inteiro num campo, ocupa os seis", () => {
  assert.deepEqual(digitarCodigo(vazio(), 0, "246810"), { digits: cod("246810"), foco: 5 });
  assert.deepEqual(digitarCodigo(cod("111111"), 3, "246 810"), { digits: cod("246810"), foco: 5 });
  // Sem trocar o que havia no campo: antes virava 124681 e já enviava, gastando uma tentativa.
  for (const junto of ["1246810", "2468101"]) assert.deepEqual(digitarCodigo(cod("1").concat(Array(5).fill("")), 0, junto), { digits: cod("246810"), foco: 5 });
});

test("código: dois dígitos rápidos num campo vazio seguem para o próximo, sem passar do fim", () => {
  assert.deepEqual(digitarCodigo(vazio(), 1, "46"), { digits: ["", "4", "6", "", "", ""], foco: 3 });
  assert.deepEqual(digitarCodigo(vazio(), 5, "46"), { digits: ["", "", "", "", "", "4"], foco: 5 });
});

test("código: apagar ou digitar letra esvazia só aquele campo", () => {
  assert.deepEqual(digitarCodigo(cod("246810"), 2, ""), { digits: ["2", "4", "", "8", "1", "0"], foco: 2 });
  assert.deepEqual(digitarCodigo(vazio(), 2, "a"), { digits: vazio(), foco: 2 });
});

test("login: número sem convite diz onde pedir, nas duas telas", () => {
  const ler = (p: string) => readFileSync(new URL(p, import.meta.url), "utf8");
  assert.match(ler("../components/PedirConvite.tsx"), /https:\/\/instagram\.com\/usemila\.ai/);
  for (const p of ["../app/(site)/login/page.tsx", "../app/(site)/login/verify/page.tsx"]) {
    assert.match(ler(p), /setErro\(SEM_CONVITE\)/);
    assert.match(ler(p), /erro === SEM_CONVITE \? <PedirConvite \/>/);
  }
});
