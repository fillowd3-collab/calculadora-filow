/* Biblioteca de projetos (Minha oficina): guarda as configurações das peças geradas, não o arquivo 3D.
   Cada item fica numa linha da tabela public.biblioteca (supabase/04-biblioteca.sql), só visível para o dono.
   Peso: ~1 KB de configurações + ~10 KB da miniatura em JPEG. O 3MF/STL é refeito na hora ao abrir. */
export const LIMITE = 300;
export const TIPOS = {
 chaveiro: {nome: 'Chaveiro', url: '/chaveiro/'}, letreiro: {nome: 'Letreiro', url: '/letreiro/'},
 qrcode: {nome: 'QR Code 3D', url: '/qrcode/'}, caixas: {nome: 'Caixa / organizador', url: '/caixas/'}
};
export function conta(){
 return new Promise(res => { const tenta = () => { const c = window.FilowConta; if (!c) return setTimeout(tenta, 60); c.onUser(u => res({sb: c.sb, usuario: u, c})) }; tenta() });
}
export async function listar(){
 const {sb, usuario} = await conta(); if (!usuario) return null;
 const {data, error} = await sb.from('biblioteca').select('id,tipo,nome,foto,criado_em,atualizado_em').order('atualizado_em', {ascending: false}).limit(LIMITE);
 if (error) throw error; return data;
}
export async function obter(id){
 const {sb, usuario} = await conta(); if (!usuario) return null;
 const {data, error} = await sb.from('biblioteca').select('*').eq('id', id).maybeSingle(); if (error) throw error; return data;
}
export async function salvar(item){
 const {sb, usuario} = await conta(); if (!usuario) throw new Error('sem conta');
 const linha = {tipo: item.tipo, nome: String(item.nome || 'Projeto').slice(0, 80), dados: item.dados, foto: item.foto || null, atualizado_em: new Date().toISOString()};
 const q = item.id ? sb.from('biblioteca').update(linha).eq('id', item.id) : sb.from('biblioteca').insert({...linha, user_id: usuario.id});
 const {data, error} = await q.select('id').single(); if (error) throw error; return data.id;
}
export async function renomear(id, nome){ const {sb} = await conta(); const {error} = await sb.from('biblioteca').update({nome: String(nome).slice(0, 80), atualizado_em: new Date().toISOString()}).eq('id', id); if (error) throw error }
export async function excluir(id){ const {sb} = await conta(); const {error} = await sb.from('biblioteca').delete().eq('id', id); if (error) throw error }
