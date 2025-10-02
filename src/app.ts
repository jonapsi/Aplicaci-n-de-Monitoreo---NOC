import { Server } from "./presentation/server.js";

//función auto invocada
(() => {
     main()
})();

function main(){
    Server.start();
}