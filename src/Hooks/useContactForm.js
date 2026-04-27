import { useState } from "react";

const initialValues = {
  name: "",
  email: "",
  phone: "",
  business: "",
  organization: "",
  country: "",
  message: "",
};

const useContactForm = () => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!values.name.trim()) newErrors.name = "Name is required";
    if (!values.email.includes("@")) newErrors.email = "Invalid email";
    if (!values.phone.trim()) newErrors.phone = "Phone is required";
    if (!values.business.trim()) newErrors.business = "Business type is required";
    if (!values.organization.trim()) newErrors.organization = "Company is required";
    if (!values.country) newErrors.country = "Select country";
    if (values.message.trim().length < 10) newErrors.message = "Message is too short";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    console.log(values);
    setValues(initialValues);
    setErrors({});
  };

  return {
    values,
    errors,
    handleChange,
    handleSubmit,
  };
};

export default useContactForm;