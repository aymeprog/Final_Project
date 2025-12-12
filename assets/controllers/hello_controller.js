<script type="module">
import { Application } from "stimulus";
import HelloController from "/assets/controllers/hello_controller.js";

const application = Application.start();
application.register("hello", HelloController);
</script>
