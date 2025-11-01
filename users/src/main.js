import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

let app = null;

export const mount = (el, props = {}) => {
  app = createApp(App, props);
  app.use(router);
  app.mount(el);
  
  return app;
};

export const unmount = () => {
  if (app) {
    app.unmount();
    app = null;
  }
};

if (!window.IS_INSIDE_CONTAINER) {
  const element = document.querySelector('#root');

  if (element) {
    mount(element);
  }
}
