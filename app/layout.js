import "./globals.css";

export const metadata = {
  title: "Amr Tarek Ammar | Software Engineer Portfolio",
  description: "Personal portfolio of Amr Tarek Ammar, Computer Science graduate from Ain Shams University. Specializing in full-stack engineering, backend systems, and modern software design.",
  keywords: ["Amr Tarek Ammar", "Amr Tarek", "Ain Shams University", "Full-Stack Developer", "Software Engineer", "Backend Developer", "Cairo Egypt"],
  authors: [{ name: "Amr Tarek Ammar" }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
