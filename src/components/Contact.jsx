import React from 'react'
import { MdMessage } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { FaMessage } from "react-icons/fa6";

export const Contact = () => {
  return (
    <div className="name">
        <form>
            <div className='btn'>
                <button> <MdMessage /> VIA SUPPORT CHAT</button>
                <button> <FaPhoneAlt /> VIA CALL</button>

            </div >
            <button className="boop"> <FaMessage />   VIA EMAIL FORM</button>
            <div className='put'>
                <label  className="label1"htmlFor="name">Name</label>
                <input type="text" />
                <label className="label2" htmlFor="name">E-mail</label>
               <input type="text" />
               <label className="label3" htmlFor="name">TEXT</label>
               <textarea  rows="4" cols="50">

</textarea>              

            </div>
            
            <button className='soop'>SUBMIT</button>
        </form>


<div className="haa">
    <img src="/images/aashu.svg" alt="hii" />
</div>

    </div>
  )
}
export default Contact
