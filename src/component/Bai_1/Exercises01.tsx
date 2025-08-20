import{ Component } from 'react'

interface Fullname {
    fullname: string;
}

export default class Exercises01 extends Component< object, Fullname > {
    constructor(props: object) {
        super(props);
        this.state = {
            fullname: "Nguyen Van Tung"
        }
    }
  render() {
    return (
      <div><h2>Ho va ten: {this.state.fullname}</h2></div>
    )
  }
}
