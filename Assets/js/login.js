const loginForm = document.querySelector('#login-form')

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault()

  const data = new FormData(loginForm)

  const email = data.get('email')
  const password = data.get('password')

  if (!email || !password) {
    alert('Por favor, preencha todos os campos!')
    return
  }

  const submitButton = loginForm.querySelector('.btn-login-submit')

  submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Entrando...'
  submitButton.disabled = true

  try {
    const response = await fetch('https://maid-cafe-website.vercel.app/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
      headers: {
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      alert('Falha ao fazer login. Por favor, tente novamente mais tarde')
      return
    }

    alert('Login efetuado com sucesso!')
  } catch {
    alert('Falha ao fazer login. Por favor, tente novamente mais tarde')
  }

  submitButton.innerHTML = '<i class="fas fa-sign-in-alt"></i> Entrar na conta'
  submitButton.disabled = false
})
