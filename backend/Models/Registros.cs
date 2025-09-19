using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend.Models
{
    public class Registros
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int registros_Id { get; set; }

        [ForeignKey("asistente_Id")]
        public Asistentes? IAsistentes { get; set; }
        public int asistente_Id { get; set; }

        [ForeignKey("conferencia_Id")]
        public Conferencias? IConferencias { get; set; }
        public int conferencia_Id { get; set; }
    }
}
