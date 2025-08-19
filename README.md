
# Calcify - An Apple-Calculator like Clone 

### A fully functional copy of the Apple Calculator made using basic HTML, CSS an JS.

This project is an Hobby project which was made for practicing my skills of HTML, CSS and JS. This app will have regular updates and will be developed.

## Project Structure

This project consists of 3 files :
- **index.html** - Consists of the base of the Calculator app.
- **style.CSS** - Consists of the design of the Calculator app.
- **script.js** - Consists of the main logic and animations of the app.

## Installation and Setup
1. Download the zip files.
2. Extract the zip files and open them in your code editor.
3. Open the index.html file in your browser, or use a static file server to serve the client code locally.
- Use the Live Server extension.

## How It Works

1. **HTML Structure (`index.html`)**
   - Contains a container with:
     - **Display area** – shows the current input and result.
     - **Buttons grid** – numbers, operators, and utility buttons.

2. **CSS Styling (`style.css`)**
   - Creates a **mobile-like calculator look**:
     - Dark background with rounded corners.
     - **Circular buttons** for digits and operators.
     - **Wide pill-shaped `0` button** at the bottom.
     - Orange operators (`+ - × ÷ =`), gray utilities (`AC`, `+/-`, `%`), dark numbers.

3. **JavaScript Logic (`script.js`)**
   - **Tracks user input** in a variable `currentInput`.
   - **Event listeners** on all buttons:
     - Numbers and operators (`+ - × ÷`) append to the input.
     - `AC` clears the display and resets input.
     - `+/-` toggles the sign of the current number.
     - `%` converts a number into a percentage.
     - `=` evaluates the full expression:
       - Replaces `×` with `*` and `÷` with `/` for JS evaluation.
       - Uses `eval()` to calculate the result safely in this simple app.
   - **Updates the display** after each button press.

## Contributing

Contributions are welcome! If you'd like to contribute to the development of Calcify, feel free to fork the repository, make changes, and submit a pull request.

## License

This project is open-source and available under the MIT License.

If you have any questions or suggestions, feel free to contact me.

Happy Calculating with Calcify!