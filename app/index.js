import React from "react";

import Form from '../src';

export default function App() {
    return (
        <Form
            title="Title is here"
            // description="Description is here"
            controls={[
                { title: "Next" },
                { title: "Back" },
                { title: "Back" },
                { title: "..." },
            ]}
        />
    );
}