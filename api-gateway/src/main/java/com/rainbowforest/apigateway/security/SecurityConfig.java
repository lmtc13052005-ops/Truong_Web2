package com.rainbowforest.apigateway.security;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityConfigurerAdapter;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig extends WebSecurityConfigurerAdapter {

    @Autowired
    private JwtRequestFilter jwtRequestFilter;

    @Override
    protected void configure(HttpSecurity http) throws Exception {
        http.cors().and().csrf().disable()
                .authorizeRequests()
                .antMatchers(org.springframework.http.HttpMethod.GET, "/api/accounts/users/**").authenticated()
                .antMatchers("/api/accounts/users/**").hasAnyAuthority("ROLE_ADMIN", "ADMIN")
                .antMatchers("/api/catalog/admin/**", "/api/shop/admin/**").hasAnyAuthority("ROLE_ADMIN", "ROLE_SALES", "ROLE_EDITOR", "ADMIN", "SALES", "EDITOR")
                .antMatchers("/api/accounts/authenticate", "/api/accounts/registration", "/api/catalog/**", "/api/shop/**").permitAll()
                .anyRequest().authenticated()
                .and()
                .sessionManagement()
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS);

        http.addFilterBefore(jwtRequestFilter, UsernamePasswordAuthenticationFilter.class);
    }
}
