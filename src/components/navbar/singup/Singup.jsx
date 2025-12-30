import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../../../firebase/firebase.ninit";

const Singup = () => {
  const [eroor, setEroor] = useState(null);
  const handleSignup = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    const terms = form.terms;
    console.log("singup form submitted", name, email, password);
    setEroor(null);

    if (!terms.checked) {
      alert("you must agree to the terms and condition");
      return;
    }
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log(user);
        event.target.reset();
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        setEroor(errorMessage);
        console.error("Error during signup:", errorCode, errorMessage);
      });
  };
  return (
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-5xl font-bold">Signup now!</h1>
        <form onSubmit={handleSignup}>
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input
              type="text"
              name="name"
              className="input"
              placeholder="Your Name"
            />

            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Email"
            />

            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input"
              placeholder="Password"
            />
            <div>
              <a className="link link-hover">Forgot password?</a>
              <div>
                <label class="label">
                  <input type="checkbox" name="terms" class="checkbox" />
                  terms and condition
                </label>
              </div>
              <p>{eroor && <span className="text-red-500">{eroor}</span>}</p>
            </div>
            <button className="btn btn-neutral mt-4">Login</button>
          </fieldset>
        </form>
        <p>you have an account?</p>
      </div>
    </div>
  );
};

export default Singup;
