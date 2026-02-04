import React from 'react'
import './Iphone12.css'
import imges from '../images/iphone11-bg.jpg'
export default function iphone12() {
  return (
    <div>
       <div className="iphone12">
        <h1>iphone 11</h1>
        <h5>Just the right amount of everything</h5>
        <h4>from 432& to &43218 with lable go</h4>
        <a href="#">learn more</a>
        <a href="#">buy</a>
        <div className="imgiphone12">
        <img src={imges} alt="iphone11-bg"/>
        </div>
    </div>
    </div>
  )
}
