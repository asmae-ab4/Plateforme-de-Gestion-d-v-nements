package com.jee.payment.config;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Collections;

public class JwtAuthenticationFilter extends OncePerRequestFilter {
    
    private static final Logger logger = LoggerFactory.getLogger(JwtAuthenticationFilter.class);

    @Override
    protected void doFilterInternal(HttpServletRequest request, 
                                  HttpServletResponse response, 
                                  FilterChain filterChain) 
            throws ServletException, IOException {
        
        // L'API Gateway a déjà validé le token JWT et envoie les headers X-User-Id et X-User-Role
        // On crée l'authentification basée sur ces headers (on fait confiance à l'API Gateway)
        // Vérifier d'abord si on a déjà une authentification
        if (SecurityContextHolder.getContext().getAuthentication() == null) {
            String userRole = request.getHeader("X-User-Role");
            String userId = request.getHeader("X-User-Id");
            
            logger.debug("JWT Filter - Headers received - X-User-Id: {}, X-User-Role: {}", userId, userRole);
            
            // Si on a les headers de l'API Gateway, créer l'authentification
            if (userId != null && userRole != null) {
                SimpleGrantedAuthority authority = new SimpleGrantedAuthority(userRole);
                UsernamePasswordAuthenticationToken authToken = 
                    new UsernamePasswordAuthenticationToken(
                        userId, // Stocker l'ID utilisateur comme principal
                        null, 
                        Collections.singletonList(authority)
                    );
                SecurityContextHolder.getContext().setAuthentication(authToken);
                logger.debug("JWT Filter - Authentication created for user: {} with role: {}", userId, userRole);
            } else {
                logger.warn("JWT Filter - Missing headers - X-User-Id: {}, X-User-Role: {}", userId, userRole);
            }
        }
        
        filterChain.doFilter(request, response);
    }
}



