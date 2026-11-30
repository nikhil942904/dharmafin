function Contact() {
  return (
    <div className="contact">

      <h1>Contact Us</h1>

      <form>
        <label>Name</label>
        <input type="text" placeholder="Enter Name" required />

        <label>Email</label>
        <input type="email" placeholder="Enter Email" required />

        <label>Phone</label>
        <input type="tel" placeholder="Enter Phone" required />

        <label>Message</label>
        <textarea placeholder="Enter Message" required />

        <button type="submit">Submit</button>
      </form>

    </div>
  );
}

export default Contact;