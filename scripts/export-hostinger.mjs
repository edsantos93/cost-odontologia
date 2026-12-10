import { cpSync, copyFileSync, existsSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const buildOutput = [join(root, ".output", "public"), join(root, "dist", "client")]
  .find((directory) => existsSync(join(directory, "index.html")));
const destination = join(root, "dist-hostinger");

if (!buildOutput) {
  throw new Error("Build estático não encontrado. Execute vite build antes desta etapa.");
}
if (!existsSync(join(buildOutput, "obrigado", "index.html"))) {
  throw new Error("A rota /obrigado não foi pré-renderizada.");
}

rmSync(destination, { recursive: true, force: true });
cpSync(buildOutput, destination, { recursive: true });
rmSync(join(destination, "_headers"), { force: true });
for (const filename of ["LEIA-ME-PUBLICACAO.md", "VALIDACAO.md"]) {
  copyFileSync(join(root, filename), join(destination, filename));
}

console.log("Pacote estático gerado em dist-hostinger/; envie o CONTEÚDO dessa pasta ao public_html.");
