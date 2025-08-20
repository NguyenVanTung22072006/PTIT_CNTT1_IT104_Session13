import { Component } from 'react'

interface PersonalInformation {
    id: number;
    name: string;
    dob: string;
    address: string;
}

export default class Exercise02 extends Component< object, PersonalInformation > {
    constructor(props: object) {
        super(props)
        this.state = {
            id: 1,
            name: "Nguyen Van Tung",
            dob: "20/12/2023",
            address: "Thanh Xuan, Ha Noi"
        }
    }
  render() {
    return (
      <div>
        <h1>Thong tin ca nhan</h1>
        <h2>Id: {this.state.id}</h2>
        <h2>Ten: {this.state.name}</h2>
        <h2>Ngay sinh: {this.state.dob}</h2>
        <h2>Dia chi: {this.state.address}</h2>
      </div>
    )
  }
}
