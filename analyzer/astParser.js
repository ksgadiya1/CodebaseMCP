import esprima from "esprima";

export function parseCode(code) {
  return esprima.parseModule(code, { sourceType: "module" });
}
