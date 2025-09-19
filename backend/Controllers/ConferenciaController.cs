using backend.Data;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers
{
    [Route("api/[Controller]")]
    [ApiController]
    public class ConferenciaController : Controller
    {
        private readonly LoginDbContext _context;

        public ConferenciaController(LoginDbContext context)
        {
            _context = context;
        }

        // GET: api/Conferencias
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Conferencias>>> GetConferencias()
        {
            return await _context.Conferencias.ToListAsync();
        }

        // GET: api/Conferencias/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Conferencias>> GetConferencias(int id)
        {
            var conferencias = await _context.Conferencias.FindAsync(id);

            if (conferencias== null)
            {
                return NotFound();
            }

            return conferencias;
        }

        // PUT: api/Conferencias/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutLibros(int id, Conferencias conferencias)
        {
            if (id != conferencias.conferencia_Id)
            {
                return BadRequest();
            }

            _context.Entry(conferencias).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ConferenciasExists(id))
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

        // POST: api/Conferencias
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Conferencias>> PostConferencias(Conferencias conferencias)
        {
            _context.Conferencias.Add(conferencias);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetConferencias", new { id = conferencias.conferencia_Id}, conferencias);
        }

        // DELETE: api/Conferencias/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteConferencias(int id)
        {
            var conferencias = await _context.Conferencias.FindAsync(id);
            if (conferencias== null)
            {
                return NotFound();
            }

            _context.Conferencias.Remove(conferencias);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool ConferenciasExists(int id)
        {
            return _context.Conferencias.Any(e => e.conferencia_Id == id);
        }
    }
}
