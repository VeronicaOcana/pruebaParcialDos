using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend.Models
{
    public class Conferencias
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int conferencia_Id { get; set; }
        public string nombre { get; set; }
        public DateTime fecha { get; set; }
        public string ubicacion { get; set; }
        public string dscripcion { get; set; }
    }
}
