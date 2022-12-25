<?php

if (!function_exists('check_word')) {
    /**
     * @param $left
     * @param $right
     *
     * @return bool
     */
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

if (!function_exists('highlight_word')) {
    /**
     * @param $paragraph
     * @param $key
     *
     * @return string
     */
    function highlight_word($paragraph, $key) {
        $pattern = preg_process($key);
        $pattern = "/^$pattern|\s+$pattern/mi";
        $paragraph = preg_replace_callback($pattern, 'add_tag', $paragraph);
        return $paragraph;
    }
}

if (!function_exists('add_tag')) {
    /**
     * @param $matches
     * @return string
     */
    function add_tag($matches) {
        $open_tag = '*=*=*=*=*='; $close_tag = '=*=*=*=*=*';
        return ' '.$open_tag.trim($matches[0]).$close_tag.' ';
    }
}

if (!function_exists('preg_process')) {
    /**
     * @param $keyword
     * @return string
     */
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
