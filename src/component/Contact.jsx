import React from "react";

const Contact = () => {
  return (
    <>
      <div className="contact">
        <form>
        <h1>Book Your Order</h1>
          <label>Name</label>
          <input type="text"/>
          <label>Email</label>
          <input type="text"/>
          <label>Contact</label>
          <input type="text"/>
          <label>Submit Query</label>
          <textarea></textarea>
          <input type="submit" className="sbtn" value="Submit"/>
        </form>
      </div>
    </>
  );
};

export default Contact;
