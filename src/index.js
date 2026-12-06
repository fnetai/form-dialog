import React from 'react';
import Layout from "@fnet/react-layout-asya";

/**
 * A screen that says something and asks for nothing: a welcome, a statement between two
 * questions, the end.
 *
 * It is the frame of a screen (@fnet/react-layout-asya) with no content: a title, a few words,
 * and the buttons. Every prop is the frame's.
 */
export default (props) => {
  return (
    <Layout {...props} />
  );
}
