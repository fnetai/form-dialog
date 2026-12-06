import React from "react";

import Dialog from '../src';

// A page to look at the screens with: open it with ?show=<name>.
const shows = {
  welcome: { title: "Tell us about your visit", description: "Five short questions. It takes about a minute, and nothing is kept with your name.", controls: [{ title: "Start" }] },
  statement: { title: "Now a few words about the room", description: "Two questions, then you are done.", progress: 0.6, controls: [{ title: "Continue" }, { title: "Back" }] },
  end: { title: "Thank you", description: "Your answers are on their way." },
  busy: { title: "Sending your answers", description: "This takes a moment.", progress: true }
};

export default function App() {
  const name = new URLSearchParams(window.location.search).get("show") || "welcome";
  return <Dialog {...(shows[name] || shows.welcome)} actionClick={() => window.alert("the step is done")} />;
}
