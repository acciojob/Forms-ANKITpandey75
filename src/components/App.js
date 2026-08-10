import React from "react";
import { BrowserRouter as Router, Link, Route, Switch } from "react-router-dom";
import Form from "./Form";
import FormRef from "./FormRef";
import FormState from "./FormState";

export default function App() {
  return (
    <Router>
      <nav>
        <Link id="form-link" to="/">Form</Link>{" | "}
        <Link id="form-ref-link" to="/form-ref">Form with useRef</Link>{" | "}
        <Link id="form-state-link" to="/form-state">Form with useState</Link>
      </nav>

      <Switch>
        <Route exact path="/" component={Form} />
        <Route path="/form-ref" component={FormRef} />
        <Route path="/form-state" component={FormState} />
      </Switch>
    </Router>
  );
}