package com.example.exemplocrud.controller;

import com.example.exemplocrud.model.Usuario;
import com.example.exemplocrud.repository.UsuarioRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/login")
@CrossOrigin(origins = "*")
public class LoginController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    //endpoint
    @PostMapping
    public ResponseEntity<String> login(@RequestBody Usuario login, HttpSession session){
        Optional<Usuario> usuario = usuarioRepository.findByEmailAndSenha(login.getEmail(),login.getSenha());
        if (usuario.isPresent()) {
            session.setAttribute("usuarioLogado", usuario.get().getNome());
            return ResponseEntity.ok("Login bem-sucedido");
        } else{
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Usuário ou senha incorretos");
        }
    }
    //endopoint logout

    @PostMapping("/logout")
    public String logout(HttpSession session){
        session.invalidate();
        return "logout realizado com sucesso!";
    }

    @PostMapping("/register")
    public String register(@RequestBody Usuario novousuario){
        Optional<Usuario> usuarioExistente = usuarioRepository.findByEmail(novousuario.getEmail());
        if(usuarioExistente.isPresent()){
            return "Já existe um usuário com esse e-mail";
        }
        usuarioRepository.save(novousuario);
        return "Usuário registrado com sucesso!";
    }
}
