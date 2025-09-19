using backend.Data;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AsistentesController : Controller
    {
        private readonly LoginDbContext _context;

        public AsistentesController(LoginDbContext context)
        {
            _context = context;
        }

        // GET: api/Asistentes
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Asistentes>>> GetAsistentes()
        {
            return await _context.Asistentes.ToListAsync();
        }

        // GET: api/Asistentes/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Asistentes>> GetAsistentes(int id)
        {
            var asistentes = await _context.Asistentes.FindAsync(id);

            if (asistentes == null)
            {
                return NotFound();
            }

            return asistentes;
        }

        // PUT: api/Asistentes/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutAsistentes(int id, Asistentes asistentes)
        {
            if (id != asistentes.asistente_Id)
            {
                return BadRequest();
            }

            _context.Entry(asistentes).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!AsistentesExists(id))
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

        // POST: api/Asistentes
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Asistentes>> PostAsistentes(Asistentes asistentes)
        {
            _context.Asistentes.Add(asistentes);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetAsistentes", new { id = asistentes.asistente_Id}, asistentes);
        }

        // DELETE: api/Asistentes/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAsistentes(int id)
        {
            var asistentes = await _context.Asistentes.FindAsync(id);
            if (asistentes == null)
            {
                return NotFound();
            }

            _context.Asistentes.Remove(asistentes);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool AsistentesExists(int id)
        {
            return _context.Asistentes.Any(e => e.asistente_Id== id);
        }
    }
}
