import type { Directive, DirectiveBinding } from 'vue'

const hideTime = 100;

interface TooltipListeners {
  showTooltip: (e: MouseEvent) => void
  hideTooltip: () => void
}

interface HTMLElementWithTooltip extends HTMLElement {
  _tooltipListeners?: TooltipListeners
}

const tooltipElement = document.createElement('div')
tooltipElement.className = 'custom-tooltip'
tooltipElement.style.cssText = `
--pad: 0.35rem;
  position: fixed;
  padding: 8px 12px;
  opacity: 0;
  transition: opacity 0.2s;
  z-index: 9999;
  word-wrap: break-word;
  width: max-content;
  background-color: color-mix(var(--color-white) 85%, transparent);
  padding: var(--pad) calc(var(--pad) * 1.5);
  border-radius: calc(var(--border-rad) / 2);
  color: var(--color-black);
  writing-mode: initial;
  pointer-events: none;
  font-size: 0.75rem;
  font-weight: 400;
`
document.body.appendChild(tooltipElement)

if (typeof document !== 'undefined') {
  document.body.appendChild(tooltipElement)
}

let hideTimeout: ReturnType<typeof setTimeout> | null = null

export const vTooltip: Directive<HTMLElementWithTooltip, string> = {
  mounted(el: HTMLElementWithTooltip, binding: DirectiveBinding<string>) {
    const title = el.getAttribute('data-title') || binding.value
    const disabled = el.getAttribute('disabled');
    if (!title || disabled !== null) return

    const showTooltip = (e: MouseEvent): void => {
      clearTimeout(hideTimeout!)

      const text = el.getAttribute('data-title') || binding.value
      if (!text) return

      tooltipElement.textContent = text
      tooltipElement.style.opacity = '1'

      const rect = el.getBoundingClientRect()
      const tooltipRect = tooltipElement.getBoundingClientRect()

      let top = rect.top - tooltipRect.height - 8
      let left = rect.left + (rect.width - tooltipRect.width) / 2

      // Корректировка если выходит за границы экрана
      if (left < 10) left = 10
      if (left + tooltipRect.width > window.innerWidth - 10) {
        left = window.innerWidth - tooltipRect.width - 10
      }
      if (top < 10) top = rect.bottom + 8

      tooltipElement.style.top = `${top}px`
      tooltipElement.style.left = `${left}px`
    }

    const hideTooltip = (): void => {
      hideTimeout = setTimeout(() => {
        tooltipElement.style.opacity = '0'
      }, hideTime)
    }

    el.addEventListener('mouseenter', showTooltip)
    el.addEventListener('mouseleave', hideTooltip)
    el.addEventListener('mousemove', showTooltip)
    el.addEventListener('click', hideTooltip)
    el.addEventListener('dragend', hideTooltip)
    el.addEventListener('drag', hideTooltip)

    // Сохраняем слушатели для очистки
    el._tooltipListeners = { showTooltip, hideTooltip }
  },

  updated(el: HTMLElementWithTooltip, binding: DirectiveBinding<string>) {
    // Если значение изменилось, обновляем
    if (binding.value !== binding.oldValue) {
      const title = el.getAttribute('data-title') || binding.value
      if (title && tooltipElement.style.opacity === '1') {
        tooltipElement.textContent = title
      }
    }
  },

  unmounted(el: HTMLElementWithTooltip) {
    if (el._tooltipListeners) {
      el.removeEventListener('mouseenter', el._tooltipListeners.showTooltip)
      el.removeEventListener('mouseleave', el._tooltipListeners.hideTooltip)
      el.removeEventListener('mousemove', el._tooltipListeners.showTooltip)
      el.removeEventListener('click', el._tooltipListeners.hideTooltip)
      el.removeEventListener('dragend', el._tooltipListeners.hideTooltip)
      el.removeEventListener('drag', el._tooltipListeners.hideTooltip)
      delete el._tooltipListeners
    }
  }
}
