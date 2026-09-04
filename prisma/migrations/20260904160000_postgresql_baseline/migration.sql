-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "categoria" (
    "activa" BOOLEAN NOT NULL DEFAULT true,
    "descripcion" TEXT,
    "idCategoria" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "orden" INTEGER NOT NULL,

    CONSTRAINT "categoria_pkey" PRIMARY KEY ("idCategoria")
);

-- CreateTable
CREATE TABLE "cliente" (
    "apellido" TEXT,
    "email" TEXT,
    "idCliente" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "telefono" TEXT NOT NULL,

    CONSTRAINT "cliente_pkey" PRIMARY KEY ("idCliente")
);

-- CreateTable
CREATE TABLE "descuento" (
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "descripcion" TEXT NOT NULL,
    "idDescuento" SERIAL NOT NULL,
    "porcentaje" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "descuento_pkey" PRIMARY KEY ("idDescuento")
);

-- CreateTable
CREATE TABLE "detallePedido" (
    "cantidad" INTEGER NOT NULL,
    "idDetalle" SERIAL NOT NULL,
    "idPedido" INTEGER NOT NULL,
    "idProducto" INTEGER NOT NULL,
    "idVariacion" INTEGER,
    "precioBaseAplicado" DOUBLE PRECISION NOT NULL,
    "precioUnitario" DOUBLE PRECISION NOT NULL,
    "precioVariacionAplicado" DOUBLE PRECISION NOT NULL,
    "subtotal" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "detallePedido_pkey" PRIMARY KEY ("idDetalle")
);

-- CreateTable
CREATE TABLE "detallePedidoExtra" (
    "idDetalle" INTEGER NOT NULL,
    "idExtra" INTEGER NOT NULL,
    "precioExtraAplicado" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "detallePedidoExtra_pkey" PRIMARY KEY ("idDetalle","idExtra")
);

-- CreateTable
CREATE TABLE "extra" (
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "idExtra" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "precioAdicional" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "extra_pkey" PRIMARY KEY ("idExtra")
);

-- CreateTable
CREATE TABLE "historialPrecioProducto" (
    "fechaCambio" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "idHistorial" SERIAL NOT NULL,
    "idProducto" INTEGER NOT NULL,
    "precioAnterior" DOUBLE PRECISION,
    "precioNuevo" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "historialPrecioProducto_pkey" PRIMARY KEY ("idHistorial")
);

-- CreateTable
CREATE TABLE "localidad" (
    "idLocalidad" SERIAL NOT NULL,
    "idProvincia" INTEGER NOT NULL,
    "nombre" TEXT NOT NULL,

    CONSTRAINT "localidad_pkey" PRIMARY KEY ("idLocalidad")
);

-- CreateTable
CREATE TABLE "pedido" (
    "direccion" TEXT,
    "estadoPago" TEXT NOT NULL,
    "estadoPedido" TEXT NOT NULL,
    "fecha" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "idCliente" INTEGER NOT NULL,
    "idDescuento" INTEGER,
    "idLocalidad" INTEGER,
    "idPedido" SERIAL NOT NULL,
    "idSucursal" INTEGER NOT NULL,
    "idTipoEntrega" INTEGER NOT NULL,
    "idUsuario" INTEGER,
    "metodoPago" TEXT NOT NULL,
    "origenPedido" TEXT NOT NULL,
    "subtotal" DOUBLE PRECISION NOT NULL,
    "total" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "pedido_pkey" PRIMARY KEY ("idPedido")
);

-- CreateTable
CREATE TABLE "producto" (
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "descripcion" TEXT,
    "idCategoria" INTEGER NOT NULL,
    "idProducto" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "precio" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "producto_pkey" PRIMARY KEY ("idProducto")
);

-- CreateTable
CREATE TABLE "productoExtra" (
    "idExtra" INTEGER NOT NULL,
    "idProducto" INTEGER NOT NULL,

    CONSTRAINT "productoExtra_pkey" PRIMARY KEY ("idProducto","idExtra")
);

-- CreateTable
CREATE TABLE "provincia" (
    "idProvincia" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,

    CONSTRAINT "provincia_pkey" PRIMARY KEY ("idProvincia")
);

-- CreateTable
CREATE TABLE "rol" (
    "idRol" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,

    CONSTRAINT "rol_pkey" PRIMARY KEY ("idRol")
);

-- CreateTable
CREATE TABLE "sucursal" (
    "activa" BOOLEAN NOT NULL DEFAULT true,
    "direccion" TEXT NOT NULL,
    "horario" TEXT,
    "idLocalidad" INTEGER NOT NULL,
    "idSucursal" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "telefono" TEXT,

    CONSTRAINT "sucursal_pkey" PRIMARY KEY ("idSucursal")
);

-- CreateTable
CREATE TABLE "sucursalLocalidad" (
    "idLocalidad" INTEGER NOT NULL,
    "idSucursal" INTEGER NOT NULL,

    CONSTRAINT "sucursalLocalidad_pkey" PRIMARY KEY ("idSucursal","idLocalidad")
);

-- CreateTable
CREATE TABLE "sucursalProducto" (
    "disponible" BOOLEAN NOT NULL DEFAULT true,
    "idProducto" INTEGER NOT NULL,
    "idSucursal" INTEGER NOT NULL,

    CONSTRAINT "sucursalProducto_pkey" PRIMARY KEY ("idSucursal","idProducto")
);

-- CreateTable
CREATE TABLE "tipoEntrega" (
    "idTipoEntrega" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,

    CONSTRAINT "tipoEntrega_pkey" PRIMARY KEY ("idTipoEntrega")
);

-- CreateTable
CREATE TABLE "usuario" (
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "apellido" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "idRol" INTEGER NOT NULL,
    "idSucursal" INTEGER,
    "idUsuario" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "username" TEXT NOT NULL,

    CONSTRAINT "usuario_pkey" PRIMARY KEY ("idUsuario")
);

-- CreateTable
CREATE TABLE "variacion" (
    "disponible" BOOLEAN NOT NULL DEFAULT true,
    "idProducto" INTEGER NOT NULL,
    "idVariacion" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "precioAdicional" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "variacion_pkey" PRIMARY KEY ("idVariacion")
);

-- CreateIndex
CREATE UNIQUE INDEX "categoria_nombre_key" ON "categoria"("nombre");

-- CreateIndex
CREATE INDEX "detallePedido_idPedido_idx_22f28448" ON "detallePedido"("idPedido");

-- CreateIndex
CREATE INDEX "detallePedido_idProducto_idx_e5ba4014" ON "detallePedido"("idProducto");

-- CreateIndex
CREATE INDEX "detallePedido_idVariacion_idx_424e0ac9" ON "detallePedido"("idVariacion");

-- CreateIndex
CREATE INDEX "detallePedidoExtra_idDetalle_idx_a159666d" ON "detallePedidoExtra"("idDetalle");

-- CreateIndex
CREATE INDEX "detallePedidoExtra_idExtra_idx_f81988f0" ON "detallePedidoExtra"("idExtra");

-- CreateIndex
CREATE INDEX "historialPrecioProducto_idProducto_idx_e5ba4014" ON "historialPrecioProducto"("idProducto");

-- CreateIndex
CREATE INDEX "localidad_idProvincia_idx_b1be3cdc" ON "localidad"("idProvincia");

-- CreateIndex
CREATE UNIQUE INDEX "localidad_nombre_idProvincia_key" ON "localidad"("nombre", "idProvincia");

-- CreateIndex
CREATE INDEX "pedido_idCliente_idx_f51e9825" ON "pedido"("idCliente");

-- CreateIndex
CREATE INDEX "pedido_idDescuento_idx_818ca486" ON "pedido"("idDescuento");

-- CreateIndex
CREATE INDEX "pedido_idLocalidad_idx_fd06fb06" ON "pedido"("idLocalidad");

-- CreateIndex
CREATE INDEX "pedido_idSucursal_idx_009041e9" ON "pedido"("idSucursal");

-- CreateIndex
CREATE INDEX "pedido_idTipoEntrega_idx_3e937472" ON "pedido"("idTipoEntrega");

-- CreateIndex
CREATE INDEX "pedido_idUsuario_idx_2255b915" ON "pedido"("idUsuario");

-- CreateIndex
CREATE INDEX "producto_idCategoria_idx_430ced79" ON "producto"("idCategoria");

-- CreateIndex
CREATE INDEX "productoExtra_idExtra_idx_f81988f0" ON "productoExtra"("idExtra");

-- CreateIndex
CREATE INDEX "productoExtra_idProducto_idx_e5ba4014" ON "productoExtra"("idProducto");

-- CreateIndex
CREATE UNIQUE INDEX "provincia_nombre_key" ON "provincia"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "rol_nombre_key" ON "rol"("nombre");

-- CreateIndex
CREATE INDEX "sucursal_idLocalidad_idx_fd06fb06" ON "sucursal"("idLocalidad");

-- CreateIndex
CREATE INDEX "sucursalLocalidad_idLocalidad_idx_fd06fb06" ON "sucursalLocalidad"("idLocalidad");

-- CreateIndex
CREATE INDEX "sucursalLocalidad_idSucursal_idx_009041e9" ON "sucursalLocalidad"("idSucursal");

-- CreateIndex
CREATE INDEX "sucursalProducto_idProducto_idx_e5ba4014" ON "sucursalProducto"("idProducto");

-- CreateIndex
CREATE INDEX "sucursalProducto_idSucursal_idx_009041e9" ON "sucursalProducto"("idSucursal");

-- CreateIndex
CREATE UNIQUE INDEX "tipoEntrega_nombre_key" ON "tipoEntrega"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "usuario_email_key" ON "usuario"("email");

-- CreateIndex
CREATE UNIQUE INDEX "usuario_username_key" ON "usuario"("username");

-- CreateIndex
CREATE INDEX "usuario_idRol_idx_b33c6855" ON "usuario"("idRol");

-- CreateIndex
CREATE INDEX "usuario_idSucursal_idx_009041e9" ON "usuario"("idSucursal");

-- CreateIndex
CREATE INDEX "variacion_idProducto_idx_e5ba4014" ON "variacion"("idProducto");

-- AddForeignKey
ALTER TABLE "detallePedido" ADD CONSTRAINT "detallePedido_idPedido_fkey" FOREIGN KEY ("idPedido") REFERENCES "pedido"("idPedido") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "detallePedido" ADD CONSTRAINT "detallePedido_idProducto_fkey" FOREIGN KEY ("idProducto") REFERENCES "producto"("idProducto") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "detallePedido" ADD CONSTRAINT "detallePedido_idVariacion_fkey" FOREIGN KEY ("idVariacion") REFERENCES "variacion"("idVariacion") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "detallePedidoExtra" ADD CONSTRAINT "detallePedidoExtra_idDetalle_fkey" FOREIGN KEY ("idDetalle") REFERENCES "detallePedido"("idDetalle") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "detallePedidoExtra" ADD CONSTRAINT "detallePedidoExtra_idExtra_fkey" FOREIGN KEY ("idExtra") REFERENCES "extra"("idExtra") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "historialPrecioProducto" ADD CONSTRAINT "historialPrecioProducto_idProducto_fkey" FOREIGN KEY ("idProducto") REFERENCES "producto"("idProducto") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "localidad" ADD CONSTRAINT "localidad_idProvincia_fkey" FOREIGN KEY ("idProvincia") REFERENCES "provincia"("idProvincia") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "pedido" ADD CONSTRAINT "pedido_idCliente_fkey" FOREIGN KEY ("idCliente") REFERENCES "cliente"("idCliente") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "pedido" ADD CONSTRAINT "pedido_idDescuento_fkey" FOREIGN KEY ("idDescuento") REFERENCES "descuento"("idDescuento") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "pedido" ADD CONSTRAINT "pedido_idLocalidad_fkey" FOREIGN KEY ("idLocalidad") REFERENCES "localidad"("idLocalidad") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "pedido" ADD CONSTRAINT "pedido_idSucursal_fkey" FOREIGN KEY ("idSucursal") REFERENCES "sucursal"("idSucursal") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "pedido" ADD CONSTRAINT "pedido_idTipoEntrega_fkey" FOREIGN KEY ("idTipoEntrega") REFERENCES "tipoEntrega"("idTipoEntrega") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "pedido" ADD CONSTRAINT "pedido_idUsuario_fkey" FOREIGN KEY ("idUsuario") REFERENCES "usuario"("idUsuario") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "producto" ADD CONSTRAINT "producto_idCategoria_fkey" FOREIGN KEY ("idCategoria") REFERENCES "categoria"("idCategoria") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "productoExtra" ADD CONSTRAINT "productoExtra_idExtra_fkey" FOREIGN KEY ("idExtra") REFERENCES "extra"("idExtra") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "productoExtra" ADD CONSTRAINT "productoExtra_idProducto_fkey" FOREIGN KEY ("idProducto") REFERENCES "producto"("idProducto") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "sucursal" ADD CONSTRAINT "sucursal_idLocalidad_fkey" FOREIGN KEY ("idLocalidad") REFERENCES "localidad"("idLocalidad") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "sucursalLocalidad" ADD CONSTRAINT "sucursalLocalidad_idLocalidad_fkey" FOREIGN KEY ("idLocalidad") REFERENCES "localidad"("idLocalidad") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "sucursalLocalidad" ADD CONSTRAINT "sucursalLocalidad_idSucursal_fkey" FOREIGN KEY ("idSucursal") REFERENCES "sucursal"("idSucursal") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "sucursalProducto" ADD CONSTRAINT "sucursalProducto_idProducto_fkey" FOREIGN KEY ("idProducto") REFERENCES "producto"("idProducto") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "sucursalProducto" ADD CONSTRAINT "sucursalProducto_idSucursal_fkey" FOREIGN KEY ("idSucursal") REFERENCES "sucursal"("idSucursal") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "usuario" ADD CONSTRAINT "usuario_idRol_fkey" FOREIGN KEY ("idRol") REFERENCES "rol"("idRol") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "usuario" ADD CONSTRAINT "usuario_idSucursal_fkey" FOREIGN KEY ("idSucursal") REFERENCES "sucursal"("idSucursal") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "variacion" ADD CONSTRAINT "variacion_idProducto_fkey" FOREIGN KEY ("idProducto") REFERENCES "producto"("idProducto") ON DELETE NO ACTION ON UPDATE NO ACTION;
