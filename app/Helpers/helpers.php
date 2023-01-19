<?php
if (!function_exists('check_word')) {
    function check_word($left, $right) {
        $char = substr($left, -1);
        if (ctype_alnum($char)) {
            return false;
        }
        $char = substr($right, 0, 1);
        if (ctype_alnum($char)) {
            return false;
        }
        return true;
    }
}

if (!function_exists('preg_process')) {
    function preg_process($keyword) {
        $open_bracket = 'OPEN_BRACKET';
        $close_bracket = 'CLOSE_BRACKET';
        $keyword = str_replace('[', $open_bracket, $keyword);
        $keyword = str_replace(']', $close_bracket, $keyword);
        $keyword = str_replace('.', '[.]', $keyword);
        $keyword = str_replace('|', '[|]', $keyword);
        $keyword = str_replace('^', '[\^]', $keyword);
        $keyword = str_replace('$', '[$]', $keyword);
        $keyword = str_replace('+', '[+]', $keyword);
        $keyword = str_replace('*', '[*]', $keyword);
        $keyword = str_replace('?', '[?]', $keyword);
        $keyword = str_replace('{', '[{]', $keyword);
        $keyword = str_replace('}', '[}]', $keyword);
        $keyword = str_replace($open_bracket, '[\[]', $keyword);
        $keyword = str_replace($close_bracket, '[]]', $keyword);
        $keyword = preg_replace('/\s+/','\s+', $keyword);
        return $keyword.'(\s+|$)';
    }
}

if (!function_exists('highlight_word')) {
    function highlight_word($paragraph, $key, &$found) {
        $query = preg_process($key); $found = false;
        return preg_replace_callback("/^$query|\s+$query/mi", function($matches) use (&$found) {
            $found = true;
            $open_tag = '*=*=*=*=*='; $close_tag = '=*=*=*=*=*';
            return ' '.$open_tag.trim($matches[0]).$close_tag.' ';
        }, $paragraph);
    }
}