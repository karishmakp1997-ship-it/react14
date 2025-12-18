import React from "react";

// Form Tasks
import Task1_BasicInput from "./components/FormTasks/Task1_BasicInput.jsx";
import Task2_MultipleInputs from "./components/FormTasks/Task2_MultipleInputs.jsx";
import Task3_Textarea from "./components/FormTasks/Task3_Textarea.jsx";
import Task4_SelectDropdown from "./components/FormTasks/Task4_SelectDropdown.jsx";
import Task5_Checkbox from "./components/FormTasks/Task5_Checkbox.jsx";
import Task6_RadioButton from "./components/FormTasks/Task6_RadioButton.jsx";
import Task7_FormSubmit from "./components/FormTasks/Task7_FormSubmit.jsx";
import Task8_PreventDefault from "./components/FormTasks/Task8_PreventDefault.jsx";
import Task9_Validation from "./components/FormTasks/Task9_Validation.jsx";
import Task10_DynamicFields from "./components/FormTasks/Task10_DynamicFields.jsx";
import Task11_ResetFields from "./components/FormTasks/Task11_ResetFields.jsx";
import Task12_FocusInput from "./components/FormTasks/Task12_FocusInput.jsx";
import Task13_FinalForm from "./components/FormTasks/Task13_FinalForm.jsx";

// Mini Projects
import MyLogin from "./components/MiniProjects/MyLogin.jsx";
import TodoList from "./components/MiniProjects/TodoList.jsx";
import ContactForm from "./components/MiniProjects/ContactForm.jsx";

// Main Projects
import BlogWebsite from "./components/MainProjects/BlogWebsite.jsx";
import TodoApp from "./components/MainProjects/TodoApp.jsx";
import WeatherApp from "./components/MainProjects/WeatherApp.jsx";
import UserManagement from "./components/MainProjects/UserManagement.jsx";
import EcommerceProductList from "./components/MainProjects/EcommerceProductList.jsx";

const App = () => {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>React Forms & Projects Demo</h1>

      <h2>--- Form Tasks ---</h2>
      <Task1_BasicInput />
      <Task2_MultipleInputs />
      <Task3_Textarea />
      <Task4_SelectDropdown />
      <Task5_Checkbox />
      <Task6_RadioButton />
      <Task7_FormSubmit />
      <Task8_PreventDefault />
      <Task9_Validation />
      <Task10_DynamicFields />
      <Task11_ResetFields />
      <Task12_FocusInput />
      <Task13_FinalForm />

      <h2>--- Mini Projects ---</h2>
      <MyLogin />
      <TodoList />
      <ContactForm />

      <h2>--- Main Projects ---</h2>
      <BlogWebsite />
      <TodoApp />
      <WeatherApp />
      <UserManagement />
      <EcommerceProductList />
    </div>
  );
};

export default App;
