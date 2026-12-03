"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Eye, EyeOff, IdCard } from "lucide-react";
import {
  sanitizarDigitos,
  sanitizarLetras,
  sanitizarTexto,
} from "@/lib/validators";
import { registroSchema, type RegistroForm } from "@/lib/schemas";
import { CedulaInput } from "@/components/cedula-input";
import LogoImafH from "@/public/logo-imaf-horizontal.webp";
import LogoImafV from "@/public/logo-imaf-vertical.webp";
import municipios from "@/data/municipios.json";
import { dashboardPath, setSession } from "@/lib/session";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [fotoCedula, setFotoCedula] = useState<File | null>(null);
  const [fotoCedulaPreview, setFotoCedulaPreview] = useState<string | null>(
    null,
  );
  const [fotoCedulaError, setFotoCedulaError] = useState("");
  const [aceptaTerminos, setAceptaTerminos] = useState(false);

  useEffect(() => {
    return () => {
      if (fotoCedulaPreview) URL.revokeObjectURL(fotoCedulaPreview);
    };
  }, [fotoCedulaPreview]);

  const form = useForm<RegistroForm>({
    resolver: zodResolver(registroSchema),
    defaultValues: {
      primer_nombre: "",
      segundo_nombre: "",
      primer_apellido: "",
      segundo_apellido: "",
      email: "",
      nacionalidad: "V",
      cedula: "",
      telefono: "",
      fecha_nacimiento: "",
      genero: "",
      municipio: "",
      direccion: "",
      password: "",
      password_confirmation: "",
    },
  });

  const handleCedulaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFotoCedulaError("");

    if (!file) {
      setFotoCedula(null);
      setFotoCedulaPreview(null);
      return;
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setFotoCedulaError("La cédula debe ser una imagen JPG, PNG o WEBP.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setFotoCedulaError("La imagen de la cédula no debe superar los 5 MB.");
      e.target.value = "";
      return;
    }

    setFotoCedula(file);
    setFotoCedulaPreview(URL.createObjectURL(file));
  };

  const onSubmit = async (data: RegistroForm) => {
    setError("");

    if (!fotoCedula) {
      setFotoCedulaError("Debes adjuntar una imagen de la cédula.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("primer_nombre", data.primer_nombre);
      formData.append("segundo_nombre", data.segundo_nombre || "");
      formData.append("primer_apellido", data.primer_apellido);
      formData.append("segundo_apellido", data.segundo_apellido);
      formData.append("email", data.email);
      formData.append("nacionalidad", data.nacionalidad);
      formData.append("cedula", data.cedula);
      formData.append("telefono", data.telefono);
      formData.append("fecha_nacimiento", data.fecha_nacimiento);
      formData.append("genero", data.genero);
      formData.append("municipio", data.municipio);
      formData.append("direccion", data.direccion);
      formData.append("password", data.password);
      formData.append("password_confirmation", data.password_confirmation);
      formData.append("foto_cedula", fotoCedula);

      const res = await fetch(`${process.env.API_URL}api/register`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      const body = await res.json();

      if (!res.ok) {
        const messages = body.errors
          ? Object.values(body.errors).flat().join(" ")
          : body.message;
        setError(messages || "Error al registrar.");
        return;
      }

      const role = body.user.role;
      setSession(role);
      router.push(dashboardPath(role));
    } catch {
      setError("Error al conectar con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  const fieldLabel = (text: string) => (
    <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
      {text}
    </span>
  );

  return (
    <div className="min-h-screen bg-surface">
      {/* ── Banda superior editorial ── */}
      <div className="bg-surface-container-low px-8 py-6 relative overflow-hidden">
        <div className="max-w-2xl mx-auto flex items-center justify-between relative z-10">
          <Link
            href="/"
            aria-label="Ir al inicio de IMAF"
            className="flex items-center gap-3"
          >
            <div className="flex items-center">
              <Image
                src={LogoImafH}
                alt="IMAF"
                width={96}
                height={46}
                className="hidden h-auto w-24 md:block"
              />
              <Image
                src={LogoImafV}
                alt="IMAF"
                width={40}
                height={41}
                className="h-auto w-10 md:hidden"
              />
            </div>
          </Link>
          <p className="font-sans text-xs text-muted-foreground hidden sm:block">
            ¿Ya tienes cuenta?{" "}
            <Link
              href="/login"
              className="text-primary font-medium hover:text-primary/70 transition-colors"
            >
              Iniciar sesión
            </Link>
          </p>
        </div>
      </div>

      {/* ── Contenido principal ── */}
      <div className="px-8 py-10 max-w-2xl mx-auto">
        {/* Encabezado */}
        <div className="mb-10">
          <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-primary/60 font-medium mb-3 block">
            Registro de Estudiante
          </span>
          <h1 className="font-serif font-light text-5xl tight-tracking text-on-surface mb-2">
            Crea tu cuenta
          </h1>
          <p className="font-sans text-sm text-muted-foreground">
            Únete a IMAF y comienza a aprender hoy mismo
          </p>
        </div>

        <div role="alert" aria-live="assertive">
          {error && (
            <div className="bg-danger-container text-on-danger-container text-sm px-4 py-3 rounded-sm mb-8 font-sans">
              {error}
            </div>
          )}
        </div>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
          className="space-y-6"
        >
          {/* Fila 1: nombres */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="primer_nombre">
                {fieldLabel("Primer nombre")}
              </Label>
              <Input
                id="primer_nombre"
                autoComplete="given-name"
                placeholder="Juan"
                {...form.register("primer_nombre", {
                  onChange: (e) =>
                    form.setValue(
                      "primer_nombre",
                      sanitizarLetras(e.target.value),
                    ),
                })}
              />
              {form.formState.errors.primer_nombre && (
                <p className="text-sm text-danger">
                  {form.formState.errors.primer_nombre.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="segundo_nombre">
                {fieldLabel("Segundo nombre (opcional)")}
              </Label>
              <Input
                id="segundo_nombre"
                autoComplete="additional-name"
                placeholder="Pablo"
                {...form.register("segundo_nombre", {
                  onChange: (e) =>
                    form.setValue(
                      "segundo_nombre",
                      sanitizarLetras(e.target.value),
                    ),
                })}
              />
              {form.formState.errors.segundo_nombre && (
                <p className="text-sm text-danger">
                  {form.formState.errors.segundo_nombre.message}
                </p>
              )}
            </div>
          </div>

          {/* Fila 2: apellidos */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="primer_apellido">
                {fieldLabel("Primer apellido")}
              </Label>
              <Input
                id="primer_apellido"
                autoComplete="family-name"
                placeholder="Pérez"
                {...form.register("primer_apellido", {
                  onChange: (e) =>
                    form.setValue(
                      "primer_apellido",
                      sanitizarLetras(e.target.value),
                    ),
                })}
              />
              {form.formState.errors.primer_apellido && (
                <p className="text-sm text-danger">
                  {form.formState.errors.primer_apellido.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="segundo_apellido">
                {fieldLabel("Segundo apellido")}
              </Label>
              <Input
                id="segundo_apellido"
                autoComplete="family-name"
                placeholder="Gómez"
                {...form.register("segundo_apellido", {
                  onChange: (e) =>
                    form.setValue(
                      "segundo_apellido",
                      sanitizarLetras(e.target.value),
                    ),
                })}
              />
              {form.formState.errors.segundo_apellido && (
                <p className="text-sm text-danger">
                  {form.formState.errors.segundo_apellido.message}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">{fieldLabel("Correo electrónico")}</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="tu@correo.com"
              {...form.register("email")}
            />
            {form.formState.errors.email && (
              <p className="text-sm text-danger">
                {form.formState.errors.email.message}
              </p>
            )}
          </div>

          {/* Fila 2 */}
          <div className="grid grid-cols-2 gap-4">
            <CedulaInput
              nacionalidad={form.watch("nacionalidad") ?? "V"}
              onNacionalidadChange={(v) =>
                form.setValue("nacionalidad", v as "V" | "E", {
                  shouldValidate: true,
                })
              }
              cedula={form.watch("cedula")}
              onCedulaChange={(v) =>
                form.setValue("cedula", v, { shouldValidate: true })
              }
              error={
                form.formState.errors.cedula?.message
                  ? String(form.formState.errors.cedula.message)
                  : undefined
              }
              required
              id="cedula"
            />
            <div className="space-y-2">
              <Label htmlFor="telefono">{fieldLabel("Teléfono")}</Label>
              <Input
                id="telefono"
                autoComplete="tel"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="04121234567"
                maxLength={11}
                {...form.register("telefono", {
                  onChange: (e) =>
                    form.setValue(
                      "telefono",
                      sanitizarDigitos(e.target.value),
                      { shouldValidate: true },
                    ),
                })}
              />
              {form.formState.errors.telefono && (
                <p className="text-sm text-danger">
                  {form.formState.errors.telefono.message}
                </p>
              )}
            </div>
          </div>

          {/* Imagen de la cédula */}
          <div className="space-y-2">
            <Label htmlFor="foto_cedula">
              {fieldLabel("Imagen de la cédula")}
            </Label>
            <label
              htmlFor="foto_cedula"
              className="flex cursor-pointer items-center gap-4 rounded-sm border border-dashed border-outline-variant bg-surface-container-low px-4 py-3 transition-colors hover:border-primary/60"
            >
              <input
                id="foto_cedula"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="sr-only"
                onChange={handleCedulaChange}
              />
              <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-surface-container">
                {fotoCedulaPreview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={fotoCedulaPreview}
                    alt="Vista previa de la cédula"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <IdCard className="size-5 text-muted-foreground" />
                )}
              </div>
              <div className="min-w-0">
                <p className="truncate font-sans text-sm font-medium text-on-surface">
                  {fotoCedula ? fotoCedula.name : "Adjuntar imagen"}
                </p>
                <p className="font-sans text-xs text-muted-foreground">
                  JPG, PNG o WEBP · máx. 5 MB
                </p>
              </div>
            </label>
            {fotoCedulaError && (
              <p role="alert" className="text-sm text-danger">
                {fotoCedulaError}
              </p>
            )}
          </div>

          {/* Fila 3 */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fecha_nacimiento">
                {fieldLabel("Fecha de nacimiento")}
              </Label>
              <Input
                id="fecha_nacimiento"
                type="date"
                {...form.register("fecha_nacimiento")}
              />
              {form.formState.errors.fecha_nacimiento && (
                <p className="text-sm text-danger">
                  {form.formState.errors.fecha_nacimiento.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="genero">{fieldLabel("Género")}</Label>
              <Select
                value={form.watch("genero") || undefined}
                onValueChange={(value) =>
                  form.setValue("genero", value, { shouldValidate: true })
                }
              >
                <SelectTrigger id="genero">
                  <SelectValue placeholder="Seleccionar" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="masculino">Masculino</SelectItem>
                  <SelectItem value="femenino">Femenino</SelectItem>
                </SelectContent>
              </Select>
              {form.formState.errors.genero && (
                <p className="text-sm text-danger">
                  {form.formState.errors.genero.message}
                </p>
              )}
            </div>
          </div>

          {/* Fila 4 - Municipio y dirección */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="municipio">{fieldLabel("Municipio")}</Label>
              <Select
                value={form.watch("municipio") || undefined}
                onValueChange={(value) =>
                  form.setValue("municipio", value, { shouldValidate: true })
                }
              >
                <SelectTrigger id="municipio">
                  <SelectValue placeholder="Seleccionar municipio" />
                </SelectTrigger>
                <SelectContent>
                  {municipios.map((municipio) => (
                    <SelectItem key={municipio} value={municipio}>
                      {municipio}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {form.formState.errors.municipio && (
                <p className="text-sm text-danger">
                  {form.formState.errors.municipio.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="direccion">
                {fieldLabel("Dirección de habitación")}
              </Label>
              <Input
                id="direccion"
                autoComplete="street-address"
                placeholder="Av. Principal, casa N° 5"
                maxLength={255}
                {...form.register("direccion", {
                  onChange: (e) =>
                    form.setValue("direccion", sanitizarTexto(e.target.value)),
                })}
              />
              {form.formState.errors.direccion && (
                <p className="text-sm text-danger">
                  {form.formState.errors.direccion.message}
                </p>
              )}
            </div>
          </div>

          {/* Contraseñas */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="password">{fieldLabel("Contraseña")}</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="••••••••"
                  className="pr-10"
                  {...form.register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                  }
                  aria-pressed={showPassword}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-sm text-muted-foreground hover:text-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {form.formState.errors.password && (
                <p className="text-sm text-danger">
                  {form.formState.errors.password.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password_confirmation">
                {fieldLabel("Confirmar contraseña")}
              </Label>
              <Input
                id="password_confirmation"
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
                {...form.register("password_confirmation")}
              />
              {form.formState.errors.password_confirmation && (
                <p className="text-sm text-danger">
                  {form.formState.errors.password_confirmation.message}
                </p>
              )}
            </div>
          </div>

          {/* Aceptación de términos y políticas */}
          <div className="flex items-start gap-3 rounded-sm border border-outline-variant bg-surface-container-low px-4 py-3.5">
            <Checkbox
              id="acepta_terminos"
              checked={aceptaTerminos}
              onCheckedChange={(checked) => setAceptaTerminos(checked === true)}
              className="mt-0.5"
            />
            <label
              htmlFor="acepta_terminos"
              className="cursor-pointer font-sans text-xs leading-relaxed text-muted-foreground"
            >
              Al continuar y crear tu cuenta, declaras haber leído y aceptado
              los{" "}
              <Link
                href="/legal/terminos"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline underline-offset-4 hover:text-primary-hover rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Términos y condiciones de uso
              </Link>
              , el{" "}
              <Link
                href="/legal/privacidad"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline underline-offset-4 hover:text-primary-hover rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Aviso de privacidad y protección de datos
              </Link>
              , las{" "}
              <Link
                href="/legal/reglas-academicas"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline underline-offset-4 hover:text-primary-hover rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Reglas académicas y de inscripción
              </Link>{" "}
              y demás{" "}
              <Link
                href="/legal"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline underline-offset-4 hover:text-primary-hover rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Avisos legales
              </Link>{" "}
              de IMAF.
            </label>
          </div>

          {/* Submit */}
          <div className="pt-2">
            <Button
              type="submit"
              className="w-full h-11 font-sans font-semibold tracking-wide"
              disabled={loading || !aceptaTerminos}
            >
              {loading ? (
                "Registrando..."
              ) : (
                <span className="flex items-center gap-2">Crear cuenta</span>
              )}
            </Button>
          </div>
        </form>

        <div className="mt-8 pt-8 flex-col items-center justify-between">
          <p className="font-sans text-sm text-muted-foreground sm:hidden mb-6">
            ¿Ya tienes cuenta?{" "}
            <Link
              href="/login"
              className="text-primary font-medium hover:text-primary/70 transition-colors"
            >
              Iniciar sesión
            </Link>
          </p>
          <div className="ml-auto flex gap-5 text-xs text-muted-foreground">
            <a
              href="https://wa.me/584121512141"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm transition-colors hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Soporte
            </a>
            <Link
              href="/legal/privacidad"
              className="rounded-sm transition-colors hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Privacidad
            </Link>
            <Link
              href="/legal/terminos"
              className="rounded-sm transition-colors hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Términos
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
