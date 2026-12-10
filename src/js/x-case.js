// Gráficos do case (x-case.css): no toque, a coluna abre a dica com o mês e o valor.
// Com mouse a dica já abre no hover (só CSS); aqui entra só o dedo e a caneta.
(() => {
  if (!document.querySelector('.gs')) return
  let aberta = null
  const fechar = () => {
    aberta?.classList.remove('ativa')
    aberta = null
  }
  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return
    const col = e.target.closest('.gs__col')
    if (col === aberta) return
    fechar()
    if (col) {
      col.classList.add('ativa')
      aberta = col
    }
  })
  addEventListener('scroll', fechar, { passive: true })
})()
