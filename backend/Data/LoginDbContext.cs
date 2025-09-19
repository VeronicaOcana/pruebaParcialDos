using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Data
{
    public class LoginDbContext: DbContext
    {
        public LoginDbContext(DbContextOptions db):base(db)
        {
            
        }
        public DbSet<Usuarios> Usuarios { get; set; }
        public DbSet<Asistentes> Asistentes{ get; set; }
        public DbSet<Conferencias> Conferencias { get; set; }
        public DbSet<Registros> Registros { get; set; }
    }
}
