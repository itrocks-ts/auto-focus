
export function autoFocus(element: HTMLFormElement)
{
	if (element.dataset.autoFocus === 'off') return

	const fields = element.querySelectorAll<HTMLElement>('[contenteditable="true"], input, select, textarea')
	for (const field of fields) {
		if (field.matches('[readonly], input[type="submit"]')) continue
		const style = getComputedStyle(field)
		if ((style.display === 'none') || (style.visibility === 'hidden')) continue

		field.focus()
		return
	}
}
