import fetch from "node-fetch";

export const hello = () => (req, res) => {
  res.send("Hello world");
};

export const names = () => async (req, res) => {
  const url = "https://www.usemodernfullstack.dev/api/v1/users";
  let data;
  try {
    const response = await fetch(url);
    data = await response.json();
  } catch (error) {
    console.log(error);
  }

  const output = data.map((user) => `${user.name}`).join("<br />");

  res.send(output);
};
