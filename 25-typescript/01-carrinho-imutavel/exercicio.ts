/*
  Exercício: Carrinho imutável

  Regras:
  - Não altere o carrinho recebido como argumento.
  - A mesma referência de produto deve somar quantidade.
  - Quantidade deve ser inteira e maior que zero.
  - Frete é R$ 20, exceto quando o subtotal é >= R$ 200.
  - Valores monetários devem ser inteiros em centavos.

  Crie testes antes da implementação para: carrinho vazio, produto repetido,
  quantidade inválida, remoção e limite de frete grátis.
*/

export type Product = Readonly<{
  id: string;
  name: string;
  priceInCents: number;
}>;

export type CartItem = Readonly<{
  product: Product;
  quantity: number;
}>;

export type Cart = Readonly<{
  items: readonly CartItem[];
}>;

export function addItem(cart: Cart, product: Product, quantity = 1): Cart {
  // TODO: implemente sem mutar `cart` ou `cart.items`.
  throw new Error('Not implemented');
}

export function removeItem(cart: Cart, productId: string): Cart {
  // TODO: retornar um novo carrinho, mesmo quando o produto não existir.
  throw new Error('Not implemented');
}

export function subtotalInCents(cart: Cart): number {
  // TODO: valide preço e quantidade antes de somar.
  throw new Error('Not implemented');
}

export function shippingInCents(cart: Cart): number {
  // TODO: aplique a regra de frete baseada no subtotal.
  throw new Error('Not implemented');
}
