var client = context.getVariable("request.header.client");
var weight = 1; // Default weight

if (client === "client-1") {
  weight = 2;
} else if (client === "client-2") {
  weight = 4;
} else {
    weight = 1; // Default weight for other clients
}

context.setVariable("flow.apigee.weight", weight.toString());