import { useState, useEffect } from 'react'

function App() {
  const [contas, setContas] = useState([])
  const [descricao, setDescricao] = useState('')
  const [valor, setValor] = useState('')
  const [vencimento, setVencimento] = useState('')

  // Função para buscar as contas na API (GET)
  const carregarContas = async () => {
    try {
      const resposta = await fetch('https://backend-embalagens.onrender.com/contas/pendentes')
      const dados = await resposta.json()
      setContas(dados)
    } catch (erro) {
      console.error("Erro ao buscar contas:", erro)
    }
  }

  useEffect(() => {
    carregarContas()
  }, [])

  // Função para cadastrar nova conta (POST)
  const cadastrarConta = async (e) => {
    // 1. A trava de segurança OBRIGATÓRIA
    e.preventDefault() 
    
    // 2. Validação para impedir envio vazio
    if (!descricao || !valor || !vencimento) {
      alert("⚠️ Por favor, preencha todos os campos!")
      return
    }

    try {
      const novaConta = {
        descricao: descricao,
        valor: parseFloat(valor.replace(',', '.')), // Converte a vírgula do padrão BR para o ponto americano
        vencimento: vencimento
      }

      // 3. Faz o envio (POST)
      const resposta = await fetch('https://backend-embalagens.onrender.com/contas/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novaConta)
      })

      if (!resposta.ok) {
        alert("❌ Erro: O servidor Python recusou os dados.")
        return
      }

      // 4. Sucesso! Limpa a tela e recarrega a lista
      setDescricao('')
      setValor('')
      setVencimento('')
      carregarContas()
      alert("✅ Boleto cadastrado com sucesso pelo React!")

    } catch (erro) {
      alert("🔌 Erro crítico de conexão. Verifique o terminal.")
    }
  }

  const darBaixa = async (id) => {
    await fetch(`https://backend-embalagens.onrender.com/contas/${id}/pagar`, { method: 'POST' })
    carregarContas() 
  }

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>📦 Gestor de Boletos</h2>

      <div style={{ background: '#f4f4f4', padding: '15px', borderRadius: '10px', marginBottom: '20px' }}>
        {/* O Formulario está ligado à função cadastrarConta */}
        <form onSubmit={cadastrarConta} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input required placeholder="O que é? (Ex: Bobinas)" value={descricao} onChange={e => setDescricao(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
          <input required type="text" placeholder="Valor (Ex: 150,50)" value={valor} onChange={e => setValor(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
          <input required type="date" value={vencimento} onChange={e => setVencimento(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
          
          <button type="submit" style={{ padding: '12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}>
            + Adicionar Boleto
          </button>
        </form>
      </div>

      <div>
        <h3 style={{ color: '#555' }}>Pendentes ({contas.length})</h3>
        {contas.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#888' }}>Nenhum boleto pendente! 🎉</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {contas.map(conta => (
              <div key={conta.id} style={{ background: 'white', padding: '15px', borderLeft: '5px solid #ff4d4d', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ margin: '0 0 5px 0' }}>{conta.descricao}</h4>
                    <p style={{ margin: 0, fontWeight: 'bold' }}>R$ {conta.valor}</p>
                    <small style={{ color: '#666' }}>Vence: {conta.vencimento}</small>
                  </div>
                  <button onClick={() => darBaixa(conta.id)} style={{ padding: '10px 15px', background: '#28a745', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}>
                    ✅ Pagar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App