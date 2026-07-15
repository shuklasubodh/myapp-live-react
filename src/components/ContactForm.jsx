import { useState } from "react";
import FlexBox from "./containers/FlexBox";

// create a contact form component
const ContactForm = () => {
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", form);
    // Here you would typically send the form data to a server
  };

  const handleReset = () => {
    setForm({ firstname: "", lastname: "", email: "", message: "" });
  };

  return (
    <FlexBox
      width="100%"
      direction="column"
      padding="25px"
      background="#fff"
      borderRadius="10px"
    >
      <form onSubmit={handleSubmit} onReset={handleReset}>
        <FlexBox direction="column" gap="10px">
          <h1>Flex Contact Form</h1>

          {/* First Name */}
          <FlexBox direction="column" gap="5px">
            <label htmlFor="firstname">First Name</label>
            <input
              type="text"
              id="firstname"
              name="firstname"
              value={form.firstname}
              onChange={handleChange}
              required
            />
          </FlexBox>

          {/* Last Name */}
          <FlexBox direction="column" gap="5px">
            <label htmlFor="lastname">Last Name</label>
            <input
              type="text"
              id="lastname"
              name="lastname"
              value={form.lastname}
              onChange={handleChange}
            />
          </FlexBox>

          {/* Email */}
          <FlexBox direction="column" gap="5px">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          </FlexBox>

          {/* Message */}
          <FlexBox direction="column" gap="5px">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
            />
          </FlexBox>

          {/* Submit button */}
          <FlexBox direction="column" gap="10px">
            <button type="submit">Submit</button>
            <button type="reset">Reset</button>
          </FlexBox>
        </FlexBox>
      </form>
    </FlexBox>
  );
};

export default ContactForm;
