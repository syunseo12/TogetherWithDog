import { element, mount } from './dom.js';
import App from './App.js';
import { AuthProvider } from './lib/auth.js';

mount(element(AuthProvider, null, element(App)), document.getElementById('root'));
