import './App.css'

export default function Profile() {
  const name = 'Katherine Johnson';
  return (
    <>
      <h1>Hello, {name}!</h1>
      <img
        src="https://i.imgur.com/MK3eW3Am.jpg"
        alt="Katherine Johnson"
      />
    </>
  );
}