consta express=requiere('express')
Consta basicAuth = requiere('express-basic-auth');
Const sqlite3=requiere(sqlite3').verbose();
Const multer=requiere('multer');
Const path=requiere('path')
Const fs=requiere('fs');
Const app=express();
Const port=3000;
Const dir='./uploads';
If(fs.existSYnc(dir))
Fs.mkdirSync(dir);
App.use(basicAuth((
User{'kcorrea':'17560014'}
Challenge:true,
  realm:'Sistema de gestion casos'
}));
App.use(express.json());
App.use(express.static(_dirname));
App.use('/uploads',express.static('uploads'));
Const storege=multer.diskSTorage({
Destination:'uploads/',
Filename:(req,file,cb)={
  cb(null,date.now()+'_'+file.originalmente);
}
});
Const upload=multer({storage:storage});
const db=new sqlite3.Database('./gestion_casos.db')

db.serialize(()=>{
  //tabla de beneficios 
             db.ru (CREATE TABLE IF NOT EXISTS beneficiarios(
               id INTEGER PRYMARY KEY AUTOINCREMENT, 
               nombre TEXT,
               apellido TEXT,
               indentificacion TEXT UNIQUE,
               direccion TEXT,
  )');
            //tabla de casos 
  db.rum('CREATE TABLE IF NOT EXISTS casos(
         id_caso INTEGER PRIMARY KEY AUTOINCREMENT,
         id_beneficiario INTEGER,
         tipo_caso TEXT,
         responsable TEXT,
         referencia TEXT, 
         estado TEXT DEFAULT'Abierto'
         fecha_inicio DATETIME DEFAULT CURRENT_TIMESTAMP,
           FOREIGN KEY (id_beneficiario) REFERENCES beneficiarios(id)
  )');
  // Tabla de bitacora/Intervenciones 
Db.run('CREATE TABLe IF NOT EXISTS intervenciones(
       id_int INTEGER PRIMARY KEY AUTOINCREMENT,
  id_caso INTEGER,
  fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
  tipo_accion TEXT,
  descripcion TEXT,
  archivo TEXT,
  archivo_adjunto TEXT, 
  FOREiGN  KEY (id_caso) REFERENCES casos (id_caso)
)');
})
App.post('api/beneficiario', (req,res) => {
  const{nombre,apellido,identificacion,direccion}=req.body;
  db.rum('INSERT INTO beneficiarios(nombre,apellido,identicacion,direccion)VALUES (?,?,?,?)'.
         [nombre, apellido,identifiicacion,direccion],funtion(err){
         if (err) return res.status(400).json({error."ID duplicado o error en datos"});
Res.json({id:this.lastiD});
  });
    });
// Crear caso
           







  
  
