# Final PAV2 - 03/12/2026

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.0.2.

## Development server frontend

To start a local development server, run:

```bash
ng serve
```
## Development server backend

To start a local development json-server, run:

```bash
npx json-server db.json
```

## Enunciado: Gestión de Turnos (AMBC)

El objetivo de este proyecto es implementar las funcionalidades faltantes para la gestión de turnos de una peluquería (AMBC) en la aplicación. 
A continuación, se describen las tareas principales y las condiciones específicas que se deben cumplir:

### Tareas a completar:
1. **Implementar el AMBC de Turnos**:
  - Completar la lógica correspondiente a las acciones de **Crear**, **Editar** y **Eliminar**.
  - Los fragmentos del código donde se deben implementar estas funcionalidades están marcados con comentarios `TODO`.

2. **Validar formularios**:
  - Asegurarse de que las validaciones del formulario de Crear/Editar se ejecuten correctamente.
  - Mostrar mensajes de error claros en pantalla cuando ocurran errores de validación.

### Validaciones de los campos del formulario:
- **NombreCliente**:
  - Es un campo requerido.
  - Debe contener al menos 3 caracteres.

- **Servicio**:
  - Es un campo requerido.
  - Debe contener uno de estos valores: [Corte, Color, Peinado].

- **Fecha**:
  - Es un campo requerido.
  - El valor debe mayor o igual a fecha actual.

- **Hora**:
  - Es un campo requerido.


