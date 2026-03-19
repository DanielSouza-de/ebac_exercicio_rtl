import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom'
import App from './App'

describe('Teste de comentários', () => {
it('deve inserir um comentário na tela', async () => {
    const user = userEvent.setup()

    render(<App />)

    const input = screen.getByTestId('input-comentario')
    const botao = screen.getByTestId('botao-enviar')

    await user.type(input, 'Comentário único')
    await user.click(botao)

    expect(await screen.findByText('Comentário único')).toBeInTheDocument()

    const items = await screen.findAllByRole('listitem')
    expect(items).toHaveLength(1)
})

it('deve inserir dois comentários na tela', async () => {
    const user = userEvent.setup()

    render(<App />)

    const input = screen.getByTestId('input-comentario')
    const botao = screen.getByTestId('botao-enviar')

    await user.type(input, 'Comentário 1')
    await user.click(botao)

    await user.type(input, 'Comentário 2')
    await user.click(botao)

    expect(await screen.findByText('Comentário 1')).toBeInTheDocument()
    expect(await screen.findByText('Comentário 2')).toBeInTheDocument()

    const items = await screen.findAllByRole('listitem')
    expect(items).toHaveLength(2)
    })
})