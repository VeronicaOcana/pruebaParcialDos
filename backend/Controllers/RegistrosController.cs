using backend.Data;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers
{
    [Route("api/[Controller]")]
    [ApiController]
    public class RegistrosController : Controller
    {
        private readonly LoginDbContext _context;

        public RegistrosController(LoginDbContext context)
        {
            _context = context;
        }

        // GET: api/Registros
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Registros>>> GetRegistros()
        {
            var registros = await _context.Registros
                .Include(p => p.IAsistentes)
                .Include(p => p.IConferencias)
                .ToListAsync();

            return Ok(registros); // ✅ Aquí sí devuelves correctamente la lista
        }


        // GET: api/Registros/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Registros>> GetRegistros(int id)
        {
            var registro = await _context.Registros
                .Include(p => p.IAsistentes)
                .Include(p => p.IConferencias)
                .FirstOrDefaultAsync(p => p.registros_Id == id);

            if ( registro== null)
            {
                return NotFound();
            }

            return registro;
        }

        // POST: api/Registros
        [HttpPost]
        public async Task<ActionResult<Registros>> PostRegistros(Registros registro)
        {
            _context.Registros.Add(registro);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetRegistros), new { id = registro.registros_Id}, registro);
        }

        // PUT: api/Registros/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutRegistros(int id, Registros registro)
        {
            if (id != registro.registros_Id)
            {
                return BadRequest();
            }

            _context.Entry(registro).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!RegistrosExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // DELETE: api/Registros/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteRegistros(int id)
        {
            var registro = await _context.Registros.FindAsync(id);
            if (registro == null)
            {
                return NotFound();
            }

            _context.Registros.Remove(registro);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool RegistrosExists(int id)
        {
            return _context.Registros.Any(p => p.registros_Id == id);
        }
    }
}
