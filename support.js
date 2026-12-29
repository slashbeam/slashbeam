// Copies the address, for everybody whose mail isn't in a program on this computer.
for (const button of document.querySelectorAll('[data-copy]')) {
  const { textContent: label, dataset: { copy, copied } } = button
  button.onclick = async () => {
    await navigator.clipboard.writeText(copy)
    button.textContent = copied
    setTimeout(() => { button.textContent = label }, 2000)
  }
}
