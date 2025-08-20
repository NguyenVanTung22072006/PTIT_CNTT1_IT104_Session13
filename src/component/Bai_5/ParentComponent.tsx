import { Component } from 'react'
import ChildrenComponent from './ChildrenComponent'

interface Product {
  id: number;
  name: string;
  price: string;
  quantity: number;
}

interface ParentState {
  product: Product;
}

export default class ParentComponent extends Component<object, ParentState> {
    constructor(props: object) {
    super(props);
    this.state = {
      product: {
        id: 1,
        name: "Buoi ba roi",
        price: "12.000 đ",
        quantity: 6,
      }
    }
  }

  render() {
    return (
      <div><ChildrenComponent product={this.state.product} /></div>
    )
  }
}
