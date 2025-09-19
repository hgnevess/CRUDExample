package com.example.exemplocrud.controller;


import com.example.exemplocrud.model.Cliente;
import com.example.exemplocrud.service.ClienteService;
import org.apache.coyote.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/clientes") //endpoint
@CrossOrigin(origins = "http://127.0.0.1:5500") // libera o acesso de qualquer origem
public class ClienteController {
    @Autowired
    private ClienteService clienteService;

    @GetMapping
    public List<Cliente>listarTodos(){
        return clienteService.listarTodos();
    }
    @PostMapping
    public Cliente criarCliente(@RequestBody Cliente cliente){
        return clienteService.salvar(cliente);
    }

    @GetMapping("/{id}")
    public Cliente buscarPorId(@PathVariable Long id ){
        return clienteService.buscarPorId(id);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Long id){
        clienteService.deletar(id);
    }

    @PutMapping
    public ResponseEntity<Cliente> atualizar(@PathVariable Long id, @RequestBody Cliente clienteAtualizado){
        Cliente clienteExistente = Optional.ofNullable((clienteService.buscarPorId(id));
        if (clienteExistente.isPresent()){
            Cliente cliente = clienteExistente.get();
            cliente.setNome(clienteAtualizado.getNome());
            cliente.setEmail(clienteAtualizado.getEmail());

            Cliente clienteSalvo = clienteService.salvar(cliente);
            return ResponseEntity.ok(clienteSalvo);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
