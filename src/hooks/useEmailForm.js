import { useState } from "react";
import { trimValues } from "../utils/validation";

const IDLE = { type: "idle", message: "" };

/**
 * State and submit handling shared by the contact form and the hire form.
 * `validate` returns { fieldName: message } for every invalid field and `send`
 * rejects with an Error whose message can be shown to the visitor.
 */
const useEmailForm = ({ initialValues, validate, send, successMessage }) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(IDLE);
  const sending = status.type === "sending";

  const handleChange = ({ target: { name, value } }) => {
    setValues((current) => ({ ...current, [name]: value }));
    // Once a field has been flagged, re-check it as the visitor corrects it.
    setErrors((current) =>
      current[name]
        ? { ...current, [name]: validate(trimValues({ ...values, [name]: value }))[name] }
        : current
    );
    if (!sending) setStatus(IDLE);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const cleaned = trimValues(values);
    const found = validate(cleaned);
    setErrors(found);

    const firstInvalid = Array.from(form.elements).find(({ name }) => found[name]);
    if (firstInvalid) {
      setStatus(IDLE);
      firstInvalid.focus();
      return;
    }

    setStatus({ type: "sending", message: "" });
    try {
      await send(cleaned);
      setValues(initialValues);
      setStatus({ type: "success", message: successMessage });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    }
  };

  const resetStatus = () => setStatus(IDLE);

  return { values, errors, status, sending, handleChange, handleSubmit, resetStatus };
};

export default useEmailForm;
