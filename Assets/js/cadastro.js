const registerForm = document.querySelector('#register-form')

registerForm.addEventListener('submit', async (event) => {
  event.preventDefault()

  const data = new FormData(registerForm)

  const name = data.get('name')
  const email = data.get('email')
  const password = data.get('password')
  const confirmPassword = data.get('confirm_password')

  if (!name || !email || !password || !confirmPassword) {
    alert('Por favor, preencha todos os campos.')
    return
  }

  if (password.length < 6) {
    alert('A sua senha deve ter pelo menos 6 caracteres.')
    return
  }

  if (password !== confirmPassword) {
    alert('A confirmação de senha não corresponde à senha.')
    return
  }

  try {
    const response = await fetch('https://maid-cafe-website.vercel.app/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (response.ok) {
      alert('Conta criada com sucesso!')
      return
    }

    alert('Falha ao criar sua conta. Tente novamente mais tarde.')
  } catch {
    alert('Falha ao criar sua conta. Tente novamente mais tarde.')
  }
})
