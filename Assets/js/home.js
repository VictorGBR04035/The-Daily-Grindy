const newsletterForm = document.querySelector('#newsletter-form')

newsletterForm.addEventListener('submit', async (event) => {
  event.preventDefault()

  const data = new FormData(newsletterForm)
  const email = data.get('email')

  try {
    const response = await fetch('https://maid-cafe-website.vercel.app/subscribe', {
      method: 'POST',
      body: JSON.stringify({ email }),
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (response.ok) {
      alert('Email cadastrado com sucesso!')
      return
    }
  } catch {
    alert('Falha ao cadastra email. Tente novamente mais tarde.')
  }
})
