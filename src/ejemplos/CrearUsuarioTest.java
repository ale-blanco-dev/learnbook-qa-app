import static io.restassured.RestAssured.given;
import static io.restassured.module.jsv.JsonSchemaValidator.matchesJsonSchemaInClasspath;
import static org.junit.jupiter.api.Assertions.assertAll;
import static org.junit.jupiter.api.Assertions.assertEquals;

import io.restassured.builder.RequestSpecBuilder;
import io.restassured.http.ContentType;
import io.restassured.specification.RequestSpecification;
import java.util.UUID;
import org.junit.jupiter.api.Test;

class CrearUsuarioTest {

  record NuevoUsuario(String nombre, String correo) {
    static NuevoUsuario valido() {
      return new NuevoUsuario("Ana Rojas", "ana+" + UUID.randomUUID() + "@example.com");
    }
  }

  record Usuario(String id, String nombre, String correo) {}

  static final RequestSpecification API = new RequestSpecBuilder()
      .setBaseUri(System.getProperty("api.url", "http://localhost:8080"))
      .setContentType(ContentType.JSON)
      .build();

  @Test
  void elUsuarioCreadoSePuedeConsultar() {
    NuevoUsuario nuevo = NuevoUsuario.valido();

    Usuario creado = given().spec(API).body(nuevo)
        .when().post("/usuarios")
        .then().statusCode(201)
        .body(matchesJsonSchemaInClasspath("usuario.schema.json"))
        .extract().as(Usuario.class);

    Usuario leido = given().spec(API)
        .when().get("/usuarios/{id}", creado.id())
        .then().statusCode(200)
        .extract().as(Usuario.class);

    assertAll(
        () -> assertEquals(nuevo.nombre(), leido.nombre()),
        () -> assertEquals(nuevo.correo(), leido.correo()));
  }
}
