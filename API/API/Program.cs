using API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDataContext>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AcessoTotal", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

app.MapGet("/", () => "JOÃO HENRIQUE PELISON BASTOS");

//ENDPOINTS DE CHAMADO
//GET: http://localhost:5000/api/chamado/listar
app.MapGet("/api/chamado/listar", ([FromServices] AppDataContext ctx) =>
{
    if (ctx.Chamados.Any())
    {
        return Results.Ok(ctx.Chamados.ToList());
    }
    return Results.NotFound("Nenhum chamado encontrado");
});

//POST: http://localhost:5000/api/chamado/cadastrar
app.MapPost("/api/chamado/cadastrar", ([FromServices] AppDataContext ctx, [FromBody] Chamado chamado) =>
{
    ctx.Chamados.Add(chamado);
    ctx.SaveChanges();
    return Results.Created("", chamado);
});

//PATCH: http://localhost:5000/api/chamado/alterar/{id}
app.MapPatch("/api/chamado/alterar/{id}", ([FromServices] AppDataContext ctx, 
    [FromRoute] int id,
    [FromBody] Chamado chamadoAlterado) =>
{
    var chamado = ctx.Chamados.Find(id);
    if (chamado == null)
    {
        return Results.NotFound("Chamado não encontrado");
    }

    if (chamado.Status == "Aberto")
    {
        chamadoAlterado.Status = "Em atendimento";
    }
    if (chamado.Status == "Em atendimento")
    {
        chamadoAlterado.Status = "Resolvido";
    }

    chamado.Status = chamadoAlterado.Status;

    ctx.Chamados.Update(chamado);
    ctx.SaveChanges();
    return Results.Ok(chamado);
});

// GET: http://localhost:5000/api/chamado/naoresolvidos
app.MapGet("/api/chamado/naoresolvidos", ([FromServices] AppDataContext ctx) =>
{
    var chamados = ctx.Chamados
        .Where(s => s.Status == "Aberto" || s.Status == "Em atendimento")
        .ToList();

    if (chamados.Count > 0)
    {
        return Results.Ok(chamados);
    }

    return Results.NotFound("Nenhum chamado encontrado");
});


// GET: http://localhost:5000/api/chamado/resolvidos
app.MapGet("/api/chamado/resolvidos", ([FromServices] AppDataContext ctx) =>
{
    var chamados = ctx.Chamados
        .Where(s => s.Status == "Resolvido")
        .ToList();

    if (chamados.Count > 0)
    {
        return Results.Ok(chamados);
    }

    return Results.NotFound("Nenhum chamado encontrado");
});

// requisiao para ajudar na requisao alterar
app.MapGet("/api/chamado/buscar/{id}", (
    [FromServices] AppDataContext ctx,
    [FromRoute] int id) =>
{ 
    Chamado? chamado = ctx.Chamados.Find(id);
    if (chamado == null)
    {
        return Results.NotFound("Chamado não encontrado");
    }
    return Results.Ok(ctx.Chamados.Find(id));
});

app.UseCors("AcessoTotal");
app.Run();
