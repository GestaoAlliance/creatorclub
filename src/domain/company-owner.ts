/**
 * D-COMPANYOWNER (responsável, 2026-12-15): o CNPJ da creator pode ser de outra pessoa (ex.: um médico que emite a nota
 * pela empresa da esposa). A equipe informa na ficha o nome, o CPF e o e-mail da dona do CNPJ; ela assina o contrato
 * junto com a creator e a parceria só começa com as duas assinaturas.
 */

export type CompanyOwner = { name: string; cpf: string; email: string };

export class CompanyOwnerError extends Error {}

function cpfOk(d: string): boolean {
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
  const digit = (len: number) => {
    let sum = 0;
    for (let i = 0; i < len; i++) sum += Number(d[i]) * (len + 1 - i);
    const r = (sum * 10) % 11;
    return r === 10 ? 0 : r;
  };
  return digit(9) === Number(d[9]) && digit(10) === Number(d[10]);
}

/**
 * Confere o que a equipe digitou. Os 3 campos vazios = a creator é a dona do CNPJ (devolve null). A dona precisa ser
 * outra pessoa: CPF e e-mail diferentes dos da creator.
 */
export function parseCompanyOwner(
  raw: { name: string; cpf: string; email: string },
  creator: { cpf: string | null; email: string },
): CompanyOwner | null {
  const name = raw.name.trim().replace(/\s+/g, " ").slice(0, 120);
  const cpf = raw.cpf.replace(/\D/g, "");
  const email = raw.email.trim().toLowerCase();
  if (!name && !cpf && !email) return null;
  if (name.length < 3 || !/\s/.test(name)) throw new CompanyOwnerError("Informe o nome completo da dona do CNPJ.");
  if (!cpfOk(cpf)) throw new CompanyOwnerError("CPF da dona do CNPJ inválido: confira os números.");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 200) throw new CompanyOwnerError("E-mail da dona do CNPJ inválido.");
  if (creator.cpf && creator.cpf.replace(/\D/g, "") === cpf) throw new CompanyOwnerError("Esse é o CPF da própria creator: deixe os campos vazios quando o CNPJ é dela.");
  if (creator.email.trim().toLowerCase() === email) throw new CompanyOwnerError("Esse é o e-mail da própria creator: a dona do CNPJ precisa de um e-mail dela para assinar.");
  return { name, cpf, email };
}
