import { useState, useEffect } from "react";

async function carregarUFs(setUfs: (ufs: string[]) => void) {
  const response = await fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados");
  const ufs = await response.json();
  const siglas = ufs.map((uf: any) => uf.sigla).sort();
  setUfs(siglas);
}

async function carregarCidades(uf: string, setCidades: (cidades: string[]) => void) {
  const response = await fetch(
    `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios`
  );
  const cidades = await response.json();
  setCidades(cidades.map((c: any) => c.nome));
}

export function initEndereco() {
  const [ufs, setUfs] = useState<string[]>([]);
  const [cidades, setCidades] = useState<string[]>([]);

  useEffect(() => {
    carregarUFs(setUfs);
  }, []);

  const configurarEventoUF = (uf: string) => {
    carregarCidades(uf, setCidades);
  };

  return { ufs, cidades, configurarEventoUF };
}