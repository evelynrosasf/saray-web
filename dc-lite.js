/* Minimal runtime for the exported Claude Design pages.
   Renders <template id="dc-tpl"> with the values from Component.renderVals():
   {{path}} interpolation, <sc-for list="{{x}}" as="item"> loops and on*="{{fn}}" handlers. */
(function () {
  class DCLogic {
    constructor() { this.state = {}; }
    setState(patch) {
      this.state = Object.assign({}, this.state, patch);
      if (this._render) this._render();
    }
  }

  const RE = /\{\{\s*([\w.$]+)\s*\}\}/g;
  const get = (path, scope) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), scope);
  const interp = (str, scope) => str.replace(RE, (_, p) => {
    const v = get(p, scope);
    return v == null ? '' : String(v);
  });

  function processChildren(parent, scope) {
    Array.from(parent.childNodes).forEach((n) => processNode(n, scope));
  }

  function processNode(node, scope) {
    if (node.nodeType === 3) {
      if (node.nodeValue.indexOf('{{') !== -1) node.nodeValue = interp(node.nodeValue, scope);
      return;
    }
    if (node.nodeType !== 1) return;
    if (node.tagName.toLowerCase() === 'sc-for') {
      const m = /\{\{\s*([\w.$]+)\s*\}\}/.exec(node.getAttribute('list') || '');
      const list = (m && get(m[1], scope)) || [];
      const as = node.getAttribute('as') || 'item';
      const frag = document.createDocumentFragment();
      list.forEach((item, i) => {
        const s = Object.assign({}, scope, { [as]: item, $index: i });
        Array.from(node.childNodes).forEach((c) => {
          const copy = c.cloneNode(true);
          frag.appendChild(copy);
          processNode(copy, s);
        });
      });
      node.replaceWith(frag);
      return;
    }
    Array.from(node.attributes).forEach((a) => {
      if (a.value.indexOf('{{') === -1) return;
      const name = a.name;
      const only = /^\{\{\s*([\w.$]+)\s*\}\}$/.exec(a.value.trim());
      if (/^on/i.test(name) && only) {
        const fn = get(only[1], scope);
        node.removeAttribute(name);
        if (typeof fn === 'function') node.addEventListener(name.slice(2).toLowerCase(), fn);
      } else {
        node.setAttribute(name, interp(a.value, scope));
      }
    });
    processChildren(node, scope);
  }

  function mount(Component) {
    const root = document.getElementById('dc-root');
    const tpl = document.getElementById('dc-tpl');
    const inst = new Component();
    inst._render = () => {
      const vals = inst.renderVals() || {};
      const frag = tpl.content.cloneNode(true);
      processChildren(frag, vals);
      root.replaceChildren(frag);
    };
    inst._render();
  }

  window.DCLogic = DCLogic;
  window.DCLite = { mount };
})();
